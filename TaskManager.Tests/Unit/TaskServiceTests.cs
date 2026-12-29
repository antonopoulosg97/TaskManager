using AutoMapper;
using Microsoft.Extensions.Logging.Abstractions;
using Moq;
using TaskManager.DTO;
using TaskManager.Exceptions;
using TaskManager.Models;
using TaskManager.Repositories;
using TaskManager.Services;
using Xunit;

namespace TaskManager.Tests.Unit
{
    public class TaskServiceTests
    {
        private readonly Mock<IProjectTaskRepository> _tasks = new();
        private readonly Mock<IProjectRepository> _projects = new();
        private readonly Mock<IUserRepository> _users = new();
        private readonly TaskService _service;

        public TaskServiceTests()
        {
            _service = new TaskService(
                _tasks.Object,
                _users.Object,
                Mock.Of<IMapper>(),
                NullLogger<TaskService>.Instance,
                TestData.Context(),
                _projects.Object);
        }

        private void GivenUser(User user) =>
            _users.Setup(r => r.GetByUuidAsync(user.Uuid, It.IsAny<CancellationToken>())).ReturnsAsync(user);

        private void GivenProject(Project project) =>
            _projects.Setup(r => r.GetDetailsAsync(project.Uuid, It.IsAny<CancellationToken>())).ReturnsAsync(project);

        private void GivenTask(ProjectTask task) =>
            _tasks.Setup(r => r.GetDetailsAsync(task.Uuid, It.IsAny<CancellationToken>())).ReturnsAsync(task);

        private void GivenUsersByUuids(params User[] users) =>
            _users.Setup(r => r.GetByUuidsAsync(It.IsAny<IEnumerable<Guid>>(), It.IsAny<CancellationToken>())).ReturnsAsync(users);

        [Fact]
        public async Task CreateTask_CallerNotProjectMember_ThrowsForbidden()
        {
            User manager = TestData.NewUser(1, "MANAGE_TASKS");
            GivenUser(manager);
            var project = new Project { Name = "P" };   // no members
            GivenProject(project);

            var dto = new CreateTaskDTO { ProjectUuid = project.Uuid, Name = "T" };

            await Assert.ThrowsAsync<EntityForbiddenException>(() => _service.CreateTaskAsync(manager.Uuid, dto));
            _tasks.Verify(r => r.Add(It.IsAny<ProjectTask>()), Times.Never);
        }

        [Fact]
        public async Task CreateTask_MemberOutsideProject_ThrowsForbidden()
        {
            User manager = TestData.NewUser(1, "MANAGE_TASKS");
            User outsider = TestData.NewUser(2);
            GivenUser(manager);
            var project = new Project { Name = "P", Users = { manager } };
            GivenProject(project);
            GivenUsersByUuids(outsider);

            var dto = new CreateTaskDTO { ProjectUuid = project.Uuid, Name = "T", MembersUuids = [outsider.Uuid] };

            await Assert.ThrowsAsync<EntityForbiddenException>(() => _service.CreateTaskAsync(manager.Uuid, dto));
        }

        [Fact]
        public async Task CreateTask_AddsCreatorAsMember()
        {
            User manager = TestData.NewUser(1, "MANAGE_TASKS");
            GivenUser(manager);
            var project = new Project { Name = "P", Users = { manager } };
            GivenProject(project);
            GivenUsersByUuids();
            ProjectTask? saved = null;
            _tasks.Setup(r => r.Add(It.IsAny<ProjectTask>())).Callback<ProjectTask>(t => saved = t);

            await _service.CreateTaskAsync(manager.Uuid, new CreateTaskDTO { ProjectUuid = project.Uuid, Name = "T" });

            Assert.NotNull(saved);
            Assert.Same(project, saved.Project);
            Assert.Same(manager, saved.User);
            Assert.Contains(manager, saved.Users);
        }

        [Fact]
        public async Task DeleteTask_NotCreatorAndNotAdmin_ThrowsForbidden()
        {
            User creator = TestData.NewUser(1, "MANAGE_TASKS");
            User otherManager = TestData.NewUser(2, "MANAGE_TASKS");
            GivenUser(otherManager);
            var task = new ProjectTask { Name = "T", User = creator, UserId = creator.Id };
            GivenTask(task);

            await Assert.ThrowsAsync<EntityForbiddenException>(() => _service.DeleteTaskAsync(task.Uuid, otherManager.Uuid));
            Assert.False(task.IsDeleted);
        }

        [Fact]
        public async Task DeleteTask_AdminWhoIsNotCreator_SoftDeletesTask()
        {
            User creator = TestData.NewUser(1, "MANAGE_TASKS");
            User admin = TestData.NewUser(2, "MANAGE_TASKS", "MANAGE_USERS");
            GivenUser(admin);
            var task = new ProjectTask { Name = "T", User = creator, UserId = creator.Id };
            GivenTask(task);

            await _service.DeleteTaskAsync(task.Uuid, admin.Uuid);

            Assert.True(task.IsDeleted);
        }

        [Fact]
        public async Task UpdateTask_CreatorAlwaysStaysMember()
        {
            User creator = TestData.NewUser(1, "MANAGE_TASKS");
            GivenUser(creator);
            var project = new Project { Name = "P", Users = { creator } };
            var task = new ProjectTask { Name = "T", User = creator, UserId = creator.Id, Project = project, Users = { creator } };
            GivenTask(task);
            _users.Setup(r => r.GetByProjectAsync(project.Uuid, It.IsAny<CancellationToken>())).ReturnsAsync([creator]);
            GivenUsersByUuids();   // the update sends an empty member list

            await _service.UpdateTaskAsync(task.Uuid, creator.Uuid, new UpdateTaskDTO { Name = "Renamed" });

            Assert.Equal("Renamed", task.Name);
            Assert.Contains(creator, task.Users);
        }

        [Fact]
        public async Task UpdateTask_NameTakenInProject_ThrowsAlreadyExists()
        {
            User creator = TestData.NewUser(1, "MANAGE_TASKS");
            GivenUser(creator);
            var project = new Project { Id = 7, Name = "P", Users = { creator } };
            var task = new ProjectTask { Name = "T", User = creator, UserId = creator.Id, Project = project, ProjectId = project.Id, Users = { creator } };
            GivenTask(task);
            _users.Setup(r => r.GetByProjectAsync(project.Uuid, It.IsAny<CancellationToken>())).ReturnsAsync([creator]);
            GivenUsersByUuids();
            _tasks.Setup(r => r.NameExistsAsync(project.Id, "Taken", It.IsAny<CancellationToken>())).ReturnsAsync(true);

            await Assert.ThrowsAsync<EntityAlreadyExistsException>(() =>
                _service.UpdateTaskAsync(task.Uuid, creator.Uuid, new UpdateTaskDTO { Name = "Taken" }));
            Assert.Equal("T", task.Name);
        }

        [Fact]
        public async Task GetTask_OnlyOwnProjectsAndNotProjectMember_ThrowsForbidden()
        {
            User employee = TestData.NewUser(1);
            User member = TestData.NewUser(2);
            var project = new Project { Name = "P", Users = { member } };
            var task = new ProjectTask { Name = "T", Project = project };
            GivenTask(task);
            _users.Setup(r => r.GetByProjectAsync(project.Uuid, It.IsAny<CancellationToken>())).ReturnsAsync([member]);

            await Assert.ThrowsAsync<EntityForbiddenException>(() =>
                _service.GetTaskByUuidAsync(task.Uuid, employee.Uuid, onlyOwnProjects: true));
        }
    }
}
