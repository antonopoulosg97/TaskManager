using TaskManager.Enums;
using TaskManager.Models;

namespace TaskManager.Repositories
{
    public interface IProjectRepository : IBaseRepository<Project>
    {
        Task<Project?> GetDetailsAsync(Guid uuid, CancellationToken ct = default);        // includes creator, members and tasks
        Task<(IEnumerable<Project> Items, int TotalCount)> GetPagedAsync(
            int page, int pageSize, ProjectSortBy? sortBy, CancellationToken ct = default);
        Task<bool> NameExistsAsync(string name, CancellationToken ct = default);
    }
}
