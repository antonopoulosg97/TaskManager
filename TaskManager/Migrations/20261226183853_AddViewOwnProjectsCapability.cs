using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TaskManager.Migrations
{
    /// <inheritdoc />
    public partial class AddViewOwnProjectsCapability : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "RolesCapabilities",
                keyColumns: new[] { "CapabilitiesId", "RolesId" },
                keyValues: new object[] { 1, 3 });

            migrationBuilder.InsertData(
                table: "Capabilities",
                columns: new[] { "Id", "Description", "Name" },
                values: new object[] { 9, "View only the projects they are a member of", "VIEW_OWN_PROJECTS" });

            migrationBuilder.InsertData(
                table: "RolesCapabilities",
                columns: new[] { "CapabilitiesId", "RolesId" },
                values: new object[] { 9, 3 });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "RolesCapabilities",
                keyColumns: new[] { "CapabilitiesId", "RolesId" },
                keyValues: new object[] { 9, 3 });

            migrationBuilder.DeleteData(
                table: "Capabilities",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.InsertData(
                table: "RolesCapabilities",
                columns: new[] { "CapabilitiesId", "RolesId" },
                values: new object[] { 1, 3 });
        }
    }
}
