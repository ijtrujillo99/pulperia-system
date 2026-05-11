using Pulperia.Application.Common.Interfaces;

namespace Pulperia.Infrastructure.Persistence;

public sealed class UnitOfWork(PulperiaDbContext dbContext) : IUnitOfWork
{
    public Task<int> SaveChangesAsync(CancellationToken cancellationToken = default) =>
        dbContext.SaveChangesAsync(cancellationToken);
}
