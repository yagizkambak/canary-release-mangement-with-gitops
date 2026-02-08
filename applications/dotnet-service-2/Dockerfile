FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY ["dotnet-service-2.csproj", "./"]
RUN dotnet restore "dotnet-service-2.csproj"
COPY . .
RUN dotnet publish "dotnet-service-2.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "dotnet-service-2.dll"]
