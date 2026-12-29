using Microsoft.EntityFrameworkCore;
using TaskManager.Data;
using TaskManager.Enums;
using TaskManager.Models;

namespace TaskManager.Repositories
{
    public class UserRepository : BaseRepository<User>, IUserRepository
    {
        public UserRepository(TaskManagerContext context) : base(context)
        {
        }

        public override async Task<User?> GetByUuidAsync(Guid uuid, CancellationToken ct = default)
        {
            return await _dbSet
                .Include(u => u.Role)
                    .ThenInclude(r => r.Capabilities)
                .FirstOrDefaultAsync(u => u.Uuid == uuid, ct);
        }

        public async Task<IEnumerable<User>> GetByProjectAsync(Guid projectUuid, CancellationToken ct = default)
        {
            return await _dbSet
                .AsNoTracking()
                .Where(u => u.Projects.Any(p => p.Uuid == projectUuid))
                .ToListAsync(ct);
        }

        public async Task<User?> GetByUsernameAsync(string username, CancellationToken ct = default)
        {
            return await _dbSet
                .Include(u => u.Role)
                    .ThenInclude(r => r.Capabilities)
                .FirstOrDefaultAsync(u => u.Username == username, ct);
        }

        public async Task<IEnumerable<User>> GetByUuidsAsync(IEnumerable<Guid> uuids, CancellationToken ct = default)
        {
            return await _dbSet
                .Where(u => uuids.Contains(u.Uuid))
                .ToListAsync(ct);
        }

        public async Task<bool> UsernameExistsAsync(string username, CancellationToken ct = default)
        {
            return await _dbSet.AnyAsync(u => u.Username == username, ct);
        }

        public async Task<(IEnumerable<User> Items, int TotalCount)> GetPagedAsync(
            int page, int pageSize, UserSortBy? sortBy, bool descending, string? search, CancellationToken ct = default)
        {
            IQueryable<User> query = _dbSet.AsNoTracking().Include(u => u.Role);

            if (!string.IsNullOrWhiteSpace(search))
            {
                string term = search.Trim().ToLower().Replace('ς', 'σ');
                query = query.Where(u =>
                    EF.Functions.Unaccent((u.Firstname + " " + u.Lastname).ToLower()).Replace("ς", "σ").Contains(EF.Functions.Unaccent(term)) ||
                    EF.Functions.Unaccent((u.Lastname + " " + u.Firstname).ToLower()).Replace("ς", "σ").Contains(EF.Functions.Unaccent(term)));
            }
            IOrderedQueryable<User> ordered = sortBy switch
            {
                UserSortBy.Role => descending ?  query.OrderByDescending(u => u.RoleId) : query.OrderBy(u => u.RoleId),
                UserSortBy.CreatedAt => descending ? query.OrderByDescending(u => u.CreatedAt) : query.OrderBy(u => u.CreatedAt),
                UserSortBy.Username => descending ? query.OrderByDescending (u => u.Username) : query.OrderBy(u => u.Username),
                _ => descending ? query.OrderByDescending(u => u.Lastname) : query.OrderBy(u => u.Lastname)        
            };

           

            return await PaginateAsync(ordered.ThenBy(u => u.Id), page, pageSize, ct);
        }
    }
}
