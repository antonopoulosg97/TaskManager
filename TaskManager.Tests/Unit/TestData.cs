using Microsoft.EntityFrameworkCore;
using TaskManager.Data;
using TaskManager.Models;

namespace TaskManager.Tests.Unit
{
    // Shared builders for the unit tests. The services get mocked repositories: no database, no HTTP.
    internal static class TestData
    {
        public const string PasswordHash = "hashed-password";

        public static User NewUser(int id, params string[] capabilities) => new()
        {
            Id = id,
            Username = $"user{id}",
            Password = PasswordHash,
            Firstname = "First",
            Lastname = "Last",
            Role = new Role
            {
                Name = "ROLE",
                Capabilities = capabilities.Select(c => new Capability { Name = c }).ToList()
            }
        };

        // The services call SaveChangesAsync themselves. With mocked repositories the context tracks nothing,
        // so SaveChangesAsync returns 0 without ever opening this connection.
        public static TaskManagerContext Context() =>
            new(new DbContextOptionsBuilder<TaskManagerContext>().UseSqlite("DataSource=:memory:").Options);
    }
}
