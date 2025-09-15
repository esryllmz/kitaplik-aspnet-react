using AutoMapper;
using AutoMapper.QueryableExtensions;
using Library.Api.Application.Dtos;
using Library.Api.Domain;
using Library.Api.Infrastructure;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Library.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BooksController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IMapper _map;
    public BooksController(AppDbContext db, IMapper map){ _db=db; _map=map; }

    [HttpGet]
    public async Task<ActionResult<PagedResult<BookReadDto>>> Get([FromQuery] string? q, [FromQuery] int? categoryId,
        [FromQuery] int page=1, [FromQuery] int pageSize=10)
    {
        var query = _db.Books.Include(b=>b.Category).AsQueryable();
        if (!string.IsNullOrWhiteSpace(q))
            query = query.Where(b => b.Title.Contains(q) || b.Author.Contains(q));
        if (categoryId.HasValue)
            query = query.Where(b => b.CategoryId == categoryId);

        var total = await query.CountAsync();
        var items = await query.OrderByDescending(b=>b.CreatedAt)
                               .Skip((page-1)*pageSize)
                               .Take(pageSize)
                               .ProjectTo<BookReadDto>(_map.ConfigurationProvider)
                               .ToListAsync();

        return Ok(new PagedResult<BookReadDto>(items, total, page, pageSize));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<BookReadDto>> GetById(int id)
    {
        var book = await _db.Books.Include(x=>x.Category).FirstOrDefaultAsync(x=>x.Id==id);
        if (book is null) return NotFound();
        return _map.Map<BookReadDto>(book);
    }

    [HttpPost]
    public async Task<ActionResult<BookReadDto>> Create(BookCreateDto dto)
    {
        var entity = _map.Map<Book>(dto);
        _db.Books.Add(entity);
        await _db.SaveChangesAsync();
        var read = await _db.Books.Include(c=>c.Category).FirstAsync(b=>b.Id==entity.Id);
        return CreatedAtAction(nameof(GetById), new { id = read.Id }, _map.Map<BookReadDto>(read));
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, BookUpdateDto dto)
    {
        var book = await _db.Books.FindAsync(id);
        if (book is null) return NotFound();
        if (dto.Title != null) book.Title = dto.Title;
        if (dto.Author != null) book.Author = dto.Author;
        if (dto.Year.HasValue) book.Year = dto.Year.Value;
        if (dto.CategoryId.HasValue) book.CategoryId = dto.CategoryId.Value;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var book = await _db.Books.FindAsync(id);
        if (book is null) return NotFound();
        _db.Books.Remove(book);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}

public record PagedResult<T>(IEnumerable<T> Items, int Total, int Page, int PageSize);