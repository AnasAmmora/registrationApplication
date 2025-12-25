namespace backend.Models
{
    public class User
    {
        public int Id { get; set; }               // Primary Key
        public string Email { get; set; } = "";   // Unique
        public string PasswordHash { get; set; } = "";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
