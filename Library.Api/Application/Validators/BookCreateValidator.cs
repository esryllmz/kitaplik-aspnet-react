using FluentValidation;
using Library.Api.Application.Dtos;

namespace Library.Api.Application.Validators;

public class BookCreateValidator : AbstractValidator<BookCreateDto>
{
    public BookCreateValidator()
    {
        RuleFor(x => x.Title).NotEmpty().MinimumLength(3);
        RuleFor(x => x.Author).NotEmpty();
        RuleFor(x => x.Year).InclusiveBetween(1450, 2100);
        RuleFor(x => x.CategoryId).GreaterThan(0);
    }
}