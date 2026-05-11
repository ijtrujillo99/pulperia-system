using Microsoft.EntityFrameworkCore;

namespace Pulperia.Infrastructure.Persistence;

public sealed class PulperiaDbContext(DbContextOptions<PulperiaDbContext> options) : DbContext(options)
{
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(PulperiaDbContext).Assembly);
        base.OnModelCreating(modelBuilder);
    }
}
