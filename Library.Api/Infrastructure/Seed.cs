using Library.Api.Domain;

namespace Library.Api.Infrastructure;

public static class Seed
{
    public static void Run(AppDbContext db)
    {
        if (!db.Categories.Any())
        {
            db.Categories.AddRange(
                new Category { Id = 1, Name = "Roman" },
                new Category { Id = 2, Name = "Bilim" },
                new Category { Id = 3, Name = "Tarih" }
            );
            db.SaveChanges();
        }

        if (!db.Books.Any())
        {
            db.Books.AddRange(
                new Book { Title = "Kürk Mantolu Madonna", Author = "Sabahattin Ali", Year = 1943, CategoryId = 1 },
                new Book { Title = "Suç ve Ceza", Author = "Fyodor Dostoyevski", Year = 1866, CategoryId = 1 },
                new Book { Title = "Zamanın Kısa Tarihi", Author = "Stephen Hawking", Year = 1988, CategoryId = 2 },
                new Book { Title = "Nutuk", Author = "Mustafa Kemal Atatürk", Year = 1927, CategoryId = 3 }
            );
            db.SaveChanges();
        }
    }
}