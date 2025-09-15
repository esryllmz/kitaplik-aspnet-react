using Library.Api.Infrastructure;
using Library.Api.Domain;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Library.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly AppDbContext _db;
    public CategoriesController(AppDbContext db){ _db=db; }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Category>>> GetAll()
        => await _db.Categories.OrderBy(c=>c.Name).ToListAsync();
}