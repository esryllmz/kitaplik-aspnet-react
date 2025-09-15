namespace Library.Api.Application.Dtos;

public class BookUpdateDto
{
    public string? Title { get; set; }
    public string? Author { get; set; }
    public int? Year { get; set; }
    public int? CategoryId { get; set; }
}