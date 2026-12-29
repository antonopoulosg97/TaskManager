using AutoMapper;
using Microsoft.Extensions.Logging.Abstractions;
using Moq;
using TaskManager.DTO;
using TaskManager.Enums;
using TaskManager.Exceptions;
using TaskManager.Models;
using TaskManager.Repositories;
using TaskManager.Services;
using Xunit;

namespace TaskManager.Tests.Unit
{
    public class ProjectServiceTests
    {
        private readonly Mock<IProjectRepository> _projects = new();
        private readonly Mock<IUserRepository> _users = new();
        private readonly ProjectService _service;

        public ProjectServiceTests()
        {
            _service = new ProjectService(
                _projects.Object,
                _users.Object,
                Mock.Of<IMapper>(),
                NullLogger<ProjectService>.Instance,
                TestData.Context());
        }

        private void GivenUser(User user) =>
            _users.Setup(r => r.GetByUuidAsync(user.Uuid, It.IsAny<CancellationToken>())).ReturnsAsync(user);

        private void GivenProject(Project project) =>
            _projects.Setup(r => r.GetDetailsAsync(project.Uuid, It.IsAny<CancellationToken>())).ReturnsAsync(project);

        private void GivenUsersByUuids(params User[] users) =>
            _users.Setup(r => r.GetByUuidsAsync(It.IsAny<IEnumerable<Guid>>(), It.IsAny<CancellationToken>())).ReturnsAsync(users);

        [Fact]
        public async Task CreateProject_WithoutCreateCapability_ThrowsForbidden()
        {
            User employee = TestData.NewUser(1);
            GivenUser(employee);

            await Assert.ThrowsAsync<EntityForbiddenException>(() =>
                _service.CreateProjectAsync(employee.Uuid, new CreateProjectDTO { Name = "P" }));

            _projects.Verify(r => r.Add(It.IsAny<Project>()), Times.Never);
        }

        [Fact]
        public async Task CreateProject_NameTaken_ThrowsAlreadyExists()
        {
            User manager = TestData.NewUser(1, "CREATE_PROJECT");
            GivenUser(manager);
            _projects.Setup(r => r.NameExistsAsync("P", It.IsAny<CancellationToken>())).ReturnsAsync(true);

            await Assert.ThrowsAsync<EntityAlreadyExistsException>(() =>
                _service.CreateProjectAsync(manager.Uuid, new CreateProjectDTO { Name = "P" }));
        }

        [Fact]
        public async Task CreateProject_UnknownMember_ThrowsInvalidArgument()
        {
            User manager = TestData.NewUser(1, "CREATE_PROJECT");
            GivenUser(manager);
            GivenUsersByUuids();   // the requested member is not found

            var dto = new CreateProjectDTO { Name = "P", MembersUuids = [Guid.NewGuid()] };

            await Assert.ThrowsAsync<InvalidArgumentException>(() => _service.CreateProjectAsync(manager.Uuid, dto));
        }

        [Fact]
        public async Task CreateProject_AddsCreatorAsMember()
        {
            User manager = TestData.NewUser(1, "CREATE_PROJECT");
            User employee = TestData.NewUser(2);
            GivenUser(manager);
            GivenUsersByUuids(employee);
            Project? saved = null;
            _projects.Setup(r => r.Add(It.IsAny<Project>())).Callback<Project>(p => saved = p);

            var dto = new CreateProjectDTO { Name = "P", MembersUuids = [employee.Uuid] };
            await _service.CreateProjectAsync(manager.Uuid, dto);

            Assert.NotNull(saved);
            Assert.Same(manager, saved.User);
            Assert.Contains(manager, saved.Users);
            Assert.Contains(employee, saved.Users);
        }

        [Fact]
        public async Task DeleteProject_SoftDeletesProjectAndItsTasks()
        {
            User manager = TestData.NewUser(1, "DELETE_PROJECT");
            GivenUser(manager);
            var project = new Project
            {
                Name = "P",
                ProjectTasks = { new ProjectTask { Name = "T1" }, new ProjectTask { Name = "T2" } }
            };
            GivenProject(project);

            await _service.DeleteProjectAsync(project.Uuid, manager.Uuid);

            Assert.True(project.IsDeleted);
            Assert.All(project.ProjectTasks, t => Assert.True(t.IsDeleted));
        }

        [Fact]
        public async Task JoinProject_AlreadyMember_ThrowsAlreadyExists()
        {
            User manager = TestData.NewUser(1, "EDIT_PROJECT");
            GivenUser(manager);
            var project = new Project { Name = "P", Users = { manager } };
            GivenProject(project);

            await Assert.ThrowsAsync<EntityAlreadyExistsException>(() =>
                _service.JoinProjectAsync(project.Uuid, manager.Uuid));
        }

        [Fact]
        public async Task LeaveProject_DeletesOwnTasksAndLeavesTheOthers()
        {
            User leaving = TestData.NewUser(1, "EDIT_PROJECT");
            User other = TestData.NewUser(2, "EDIT_PROJECT");
            GivenUser(leaving);
            var ownTask = new ProjectTask { Name = "Own", UserId = leaving.Id, Users = { leaving } };
            var otherTask = new ProjectTask { Name = "Other", UserId = other.Id, Users = { other, leaving } };
            var project = new Project { Name = "P", Users = { leaving, other }, ProjectTasks = { ownTask, otherTask } };
            GivenProject(project);

            await _service.LeaveProjectAsync(project.Uuid, leaving.Uuid);

            Assert.DoesNotContain(leaving, project.Users);
            Assert.True(ownTask.IsDeleted);
            Assert.False(otherTask.IsDeleted);
            Assert.DoesNotContain(leaving, otherTask.Users);
        }

        [Fact]
        public async Task GetProject_OnlyOwnProjectsAndNotMember_ThrowsForbidden()
        {
            User employee = TestData.NewUser(1);
            var project = new Project { Name = "P", Users = { TestData.NewUser(2) } };
            GivenProject(project);

            await Assert.ThrowsAsync<EntityForbiddenException>(() =>
                _service.GetProjectByUuidAsync(project.Uuid, employee.Uuid, onlyOwnProjects: true));
        }

        [Fact]
        public async Task UpdateProject_NameTaken_ThrowsAlreadyExists()
        {
            User manager = TestData.NewUser(1, "EDIT_PROJECT");
            GivenUser(manager);
            var project = new Project { Name = "P", User = manager, UserId = manager.Id, Users = { manager } };
            GivenProject(project);
            _projects.Setup(r => r.NameExistsAsync("Taken", It.IsAny<CancellationToken>())).ReturnsAsync(true);

            var dto = new UpdateProjectDTO { Name = "Taken", Status = WorkStatus.Todo, MembersUuids = [manager.Uuid] };

            await Assert.ThrowsAsync<EntityAlreadyExistsException>(() =>
                _service.UpdateProjectAsync(project.Uuid, manager.Uuid, dto));
            Assert.Equal("P", project.Name);
        }

        [Fact]
        public async Task UpdateProject_RemovingCreator_ThrowsInvalidArgument()
        {
            User creator = TestData.NewUser(1, "EDIT_PROJECT");
            User other = TestData.NewUser(2, "EDIT_PROJECT");
            GivenUser(other);
            GivenUsersByUuids(other);
            var project = new Project { Name = "P", User = creator, UserId = creator.Id, Users = { creator, other } };
            GivenProject(project);

            var dto = new UpdateProjectDTO { Name = "P", Status = WorkStatus.Todo, MembersUuids = [other.Uuid] };

            await Assert.ThrowsAsync<InvalidArgumentException>(() =>
                _service.UpdateProjectAsync(project.Uuid, other.Uuid, dto));
            Assert.Contains(creator, project.Users);
        }

        [Fact]
        public async Task GetAllProjects_ClampsPageAndPageSize()
        {
            Guid caller = Guid.NewGuid();
            _projects.Setup(r => r.GetPagedAsync(1, 100, null, caller, true, It.IsAny<CancellationToken>()))
                .ReturnsAsync((Enumerable.Empty<Project>(), 0));

            var result = await _service.GetAllProjectsAsync(page: 0, pageSize: 500, sortBy: null, caller, onlyOwnProjects: true);

            Assert.Equal(1, result.PageNumber);
            Assert.Equal(100, result.PageSize);
            _projects.Verify(r => r.GetPagedAsync(1, 100, null, caller, true, It.IsAny<CancellationToken>()), Times.Once);
        }
    }
}
