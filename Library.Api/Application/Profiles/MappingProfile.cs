using AutoMapper;
using Library.Api.Application.Dtos;
using Library.Api.Domain;

namespace Library.Api.Application.Profiles;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<Book, BookReadDto>()
            .ForMember(d => d.CategoryName, m => m.MapFrom(s => s.Category != null ? s.Category.Name : ""));
        CreateMap<BookCreateDto, Book>();
        CreateMap<BookUpdateDto, Book>();
    }
}