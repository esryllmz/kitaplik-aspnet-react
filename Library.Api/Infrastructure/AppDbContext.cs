using Library.Api.Domain;
using Microsoft.EntityFrameworkCore;

namespace Library.Api.Infrastructure;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    public DbSet<Book> Books => Set<Book>();
    public DbSet<Category> Categories => Set<Category>();
}