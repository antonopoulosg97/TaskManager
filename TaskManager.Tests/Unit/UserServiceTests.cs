using AutoMapper;
using Microsoft.Extensions.Logging.Abstractions;
using Moq;
using TaskManager.DTO;
using TaskManager.Enums;
using TaskManager.Exceptions;
using TaskManager.Models;
using TaskManager.Repositories;
using TaskManager.Security;
using TaskManager.Services;
using Xunit;

namespace TaskManager.Tests.Unit
{
    public class UserServiceTests
    {
        private readonly Mock<IUserRepository> _users = new();
        private readonly Mock<IEncryptionUtil> _encryption = new();
        private readonly Mock<ITokenService> _tokens = new();
        private readonly UserService _service;

        public UserServiceTests()
        {
            _service = new UserService(
                _users.Object,
                TestData.Context(),
                NullLogger<UserService>.Instance,
                _encryption.Object,
                _tokens.Object,
                Mock.Of<IMapper>());
        }

        private void GivenUser(User user)
        {
            _users.Setup(r => r.GetByUuidAsync(user.Uuid, It.IsAny<CancellationToken>())).ReturnsAsync(user);
            _users.Setup(r => r.GetByUsernameAsync(user.Username, It.IsAny<CancellationToken>())).ReturnsAsync(user);
        }

        private void GivenPassword(string plainText, bool matchesStoredHash) =>
            _encryption.Setup(e => e.IsValidPassword(plainText, TestData.PasswordHash)).Returns(matchesStoredHash);

        [Fact]
        public async Task SignIn_UnknownUsername_ThrowsNotAuthorized()
        {
            var dto = new SignInDTO { Username = "nobody", Password = "secret" };

            await Assert.ThrowsAsync<EntityNotAuthorizedException>(() => _service.SignInAsync(dto));
            _tokens.Verify(t => t.GenerateToken(It.IsAny<User>()), Times.Never);
        }

        [Fact]
        public async Task SignIn_WrongPassword_ThrowsNotAuthorized()
        {
            User user = TestData.NewUser(1);
            GivenUser(user);
            GivenPassword("wrong", matchesStoredHash: false);

            var dto = new SignInDTO { Username = user.Username, Password = "wrong" };

            await Assert.ThrowsAsync<EntityNotAuthorizedException>(() => _service.SignInAsync(dto));
            _tokens.Verify(t => t.GenerateToken(It.IsAny<User>()), Times.Never);
        }

        [Fact]
        public async Task SignIn_CorrectPassword_ReturnsToken()
        {
            User user = TestData.NewUser(1);
            GivenUser(user);
            GivenPassword("right", matchesStoredHash: true);
            var token = new TokenDTO { Token = "jwt", ExpiresAt = DateTime.UtcNow.AddHours(1) };
            _tokens.Setup(t => t.GenerateToken(user)).Returns(token);

            TokenDTO result = await _service.SignInAsync(new SignInDTO { Username = user.Username, Password = "right" });

            Assert.Same(token, result);
        }

        [Fact]
        public async Task ChangePassword_WrongOldPassword_ThrowsInvalidArgument()
        {
            User user = TestData.NewUser(1);
            GivenUser(user);
            GivenPassword("wrong-old", matchesStoredHash: false);

            var dto = new ChangePasswordDTO { OldPassword = "wrong-old", NewPassword = "new" };

            await Assert.ThrowsAsync<InvalidArgumentException>(() => _service.ChangePasswordAsync(user.Uuid, dto));
            Assert.Equal(TestData.PasswordHash, user.Password);
        }

        [Fact]
        public async Task ChangePassword_NewSameAsOld_ThrowsInvalidArgument()
        {
            User user = TestData.NewUser(1);
            GivenUser(user);
            GivenPassword("same", matchesStoredHash: true);

            var dto = new ChangePasswordDTO { OldPassword = "same", NewPassword = "same" };

            await Assert.ThrowsAsync<InvalidArgumentException>(() => _service.ChangePasswordAsync(user.Uuid, dto));
        }

        [Fact]
        public async Task ChangePassword_Valid_StoresNewHash()
        {
            User user = TestData.NewUser(1);
            GivenUser(user);
            GivenPassword("old", matchesStoredHash: true);
            GivenPassword("new", matchesStoredHash: false);
            _encryption.Setup(e => e.Encrypt("new")).Returns("new-hash");

            await _service.ChangePasswordAsync(user.Uuid, new ChangePasswordDTO { OldPassword = "old", NewPassword = "new" });

            Assert.Equal("new-hash", user.Password);
            _users.Verify(r => r.Update(user), Times.Once);
        }

        [Fact]
        public async Task GetAll_ClampsPagingAndPassesTheSorting()
        {
            _users.Setup(r => r.GetPagedAsync(1, 100, UserSortBy.Username, true, "maria", It.IsAny<CancellationToken>()))
                 .ReturnsAsync((Enumerable.Empty<User>(), 0));

            var result = await _service.GetAllAsync(page: 0, pageSize: 500, UserSortBy.Username, descending: true, search: "maria");

            Assert.Equal(1, result.PageNumber);
            Assert.Equal(100, result.PageSize);
            _users.Verify(r => r.GetPagedAsync(1, 100, UserSortBy.Username, true, "maria", It.IsAny<CancellationToken>()), Times.Once);
        }
    }
}
