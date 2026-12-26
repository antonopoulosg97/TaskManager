using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;
using TaskManager.DTO;
using TaskManager.Models;

namespace TaskManager.Security
{
    public class TokenService : ITokenService
    {
        private readonly IConfiguration _configuration;

        public TokenService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public TokenDTO GenerateToken(User user)
        {
            
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Secret"]!));

            
            DateTime expiresAt = DateTime.UtcNow.AddMinutes(_configuration.GetValue<int>("Jwt:ExpiresInMinutes"));


            // Σύντομα ονόματα του προτύπου JWT. Όταν το ASP.NET διαβάζει το token, τα μετατρέπει σε
            // ClaimTypes.NameIdentifier, ClaimTypes.Name και ClaimTypes.Role.
            var claims = new List<Claim>
                {
                    new("sub", user.Uuid.ToString()),
                    new("unique_name", user.Username),
                    new("role", user.Role.Name)
                };


            claims.AddRange(user.Role.Capabilities.Select(c => new Claim("capability", c.Name)));

            
            var descriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Issuer = _configuration["Jwt:Issuer"],
                Audience = _configuration["Jwt:Audience"],
                Expires = expiresAt,
                SigningCredentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
            };

            
            return new TokenDTO
            {
                Token = new JsonWebTokenHandler().CreateToken(descriptor),
                ExpiresAt = expiresAt
            };
        }
    }
}