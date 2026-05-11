using Microsoft.Extensions.DependencyInjection;

namespace Pulperia.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        return services;
    }
}
