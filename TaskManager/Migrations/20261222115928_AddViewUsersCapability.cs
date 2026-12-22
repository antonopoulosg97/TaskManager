using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace TaskManager.Migrations
{
    /// <inheritdoc />
    public partial class AddViewUsersCapability : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Capabilities",
                columns: new[] { "Id", "Description", "Name" },
                values: new object[] { 8, "View users", "VIEW_USERS" });

            migrationBuilder.InsertData(
                table: "RolesCapabilities",
                columns: new[] { "CapabilitiesId", "RolesId" },
                values: new object[,]
                {
                    { 8, 1 },
                    { 8, 2 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "RolesCapabilities",
                keyColumns: new[] { "CapabilitiesId", "RolesId" },
                keyValues: new object[] { 8, 1 });

            migrationBuilder.DeleteData(
                table: "RolesCapabilities",
                keyColumns: new[] { "CapabilitiesId", "RolesId" },
                keyValues: new object[] { 8, 2 });

            migrationBuilder.DeleteData(
                table: "Capabilities",
                keyColumn: "Id",
                keyValue: 8);
        }
    }
}
