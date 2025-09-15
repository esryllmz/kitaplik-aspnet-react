using FluentValidation;
using Library.Api.Application.Dtos;

namespace Library.Api.Application.Validators;

public class BookUpdateValidator : AbstractValidator<BookUpdateDto>
{
    public BookUpdateValidator()
    {
        When(x => x.Title != null, () => {
            RuleFor(x => x.Title!).MinimumLength(3);
        });
        When(x => x.Author != null, () => {
            RuleFor(x => x.Author!).NotEmpty();
        });
        When(x => x.Year.HasValue, () => {
            RuleFor(x => x.Year!.Value).InclusiveBetween(1450, 2100);
        });
        When(x => x.CategoryId.HasValue, () => {
            RuleFor(x => x.CategoryId!.Value).GreaterThan(0);
        });
    }
}