FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY Pulperia.sln ./
COPY src/Pulperia.Api/Pulperia.Api.csproj src/Pulperia.Api/
COPY src/Pulperia.Application/Pulperia.Application.csproj src/Pulperia.Application/
COPY src/Pulperia.Domain/Pulperia.Domain.csproj src/Pulperia.Domain/
COPY src/Pulperia.Infrastructure/Pulperia.Infrastructure.csproj src/Pulperia.Infrastructure/
RUN dotnet restore Pulperia.sln
COPY . .
RUN dotnet publish src/Pulperia.Api/Pulperia.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS runtime
WORKDIR /app
EXPOSE 8080
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "Pulperia.Api.dll"]
