using TaskManager.Enums;
using TaskManager.Models;

namespace TaskManager.Repositories
{
    public interface IUserRepository : IBaseRepository<User>
    {
        Task<User?> GetByUsernameAsync(string username, CancellationToken ct = default);              // includes Role + Capabilities, for login
        Task<bool> UsernameExistsAsync(string username, CancellationToken ct = default);
        Task<IEnumerable<User>> GetByUuidsAsync(IEnumerable<Guid> uuids, CancellationToken ct = default);
        Task<IEnumerable<User>> GetByProjectAsync(Guid projectUuid, CancellationToken ct = default);  // project members
        Task<(IEnumerable<User> Items, int TotalCount)> GetPagedAsync(
            int page, int pageSize, UserSortBy? sortBy, bool descending, string? search, CancellationToken ct = default);
    }
}
