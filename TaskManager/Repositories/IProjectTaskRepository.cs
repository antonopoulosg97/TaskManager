using TaskManager.Models;

namespace TaskManager.Repositories
{
    public interface IProjectTaskRepository : IBaseRepository<ProjectTask>
    {
        Task<ProjectTask?> GetDetailsAsync(Guid uuid, CancellationToken ct = default);
        Task<bool> NameExistsAsync(int projectId, string name, CancellationToken ct = default);
    }
}
