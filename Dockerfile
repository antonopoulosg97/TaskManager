FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY TaskManager/TaskManager.csproj TaskManager/
RUN dotnet restore TaskManager/TaskManager.csproj
COPY TaskManager/ TaskManager/
RUN dotnet publish TaskManager/TaskManager.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "TaskManager.dll"]