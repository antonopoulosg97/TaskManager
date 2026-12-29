using System.Net;
using TaskManager.Core;
using TaskManager.DTO;
using Xunit;

namespace TaskManager.Tests
{
    // The search uses the unaccent extension of PostgreSQL, which SQLite does not have.
    public sealed class PostgresTheoryAttribute : TheoryAttribute
    {
        public PostgresTheoryAttribute()
        {
            if (Environment.GetEnvironmentVariable("TASKMANAGER_TEST_POSTGRES") is null)
                Skip = "Needs PostgreSQL: run-tests.ps1 -Postgres";
        }
    }

    public class UserSearchTests : ApiTestBase
    {
        private async Task RegisterNamed(string username, string firstname, string lastname)
        {
            var response = await Send(HttpMethod.Post, "api/v1/auth/register", body: new SignUpDTO
            {
                Username = username, Password = Password, Firstname = firstname, Lastname = lastname
            });
            await Expect(HttpStatusCode.Created, response);
        }

        private async Task<PaginatedResult<UserReadOnlyDTO>> Search(string text, int pageSize = 10)
            => await Get<PaginatedResult<UserReadOnlyDTO>>(
                $"api/v1/users?search={Uri.EscapeDataString(text)}&pageSize={pageSize}", await Admin());

        [PostgresTheory]
        [InlineData("Γιώργος Παππάς")]    // first name, last name
        [InlineData("Παππάς Γιώργος")]    // last name, first name
        [InlineData("ιώργ")]              // part of a name
        [InlineData("γιωργος παππας")]    // no accents, lower case
        [InlineData("ΓΙΏΡΓ")]             // upper case
        [InlineData("ΓΙΩΡΓΟΣ")]           // capital Σ matches the final ς
        [InlineData("  Παππάς  ")]        // spaces around the text
        public async Task Search_finds_only_the_matching_user(string text)
        {
            await RegisterNamed("giorgos", "Γιώργος", "Παππάς");
            await RegisterNamed("maria", "Μαρία", "Νικολάου");

            var result = await Search(text);

            Assert.Equal(["giorgos"], result.Data.Select(u => u.Username));
            Assert.Equal(1, result.TotalRecords);
        }

        [PostgresTheory]
        [InlineData("Παππάς", 2)]
        [InlineData("nobody", 0)]
        public async Task Search_counts_all_the_matches_and_not_only_the_page(string text, int expected)
        {
            await RegisterNamed("giorgos", "Γιώργος", "Παππάς");
            await RegisterNamed("eleni", "Ελένη", "Παππάς");
            await RegisterNamed("maria", "Μαρία", "Νικολάου");

            var result = await Search(text, pageSize: 1);

            Assert.Equal(expected, result.TotalRecords);
            Assert.Equal(Math.Min(expected, 1), result.Data.Count);
        }

        [Theory]
        [InlineData("")]
        [InlineData("   ")]
        public async Task Blank_search_returns_everyone(string text)
        {
            await RegisterNamed("giorgos", "Γιώργος", "Παππάς");
            await RegisterNamed("maria", "Μαρία", "Νικολάου");

            var result = await Search(text);

            Assert.Equal(3, result.TotalRecords); // with the admin
        }
    }
}
