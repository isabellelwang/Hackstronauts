#region Using Directives

//System Namespaces

//Project Namespaces
using HRB.OpenIt.Intellisave.Interfaces;
using HRB.OpenIt.Intellisave.Services;
using HRB.OpenIt.Intellisave.Utils;
//Microsoft Namespaces

using Microsoft.Bot.Builder.Integration.AspNet.Core;
using Microsoft.Bot.Builder;
using Microsoft.Bot.Connector.Authentication;
using Microsoft.OpenApi.Models;

//Thirdparty Namespaces

//Azure Namespaces

#endregion
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
builder.Services.AddSingleton<BotFrameworkAuthentication, ConfigurationBotFrameworkAuthentication>();
builder.Services.AddSingleton<CloudAdapter, CloudAdapterWithErrorHandler>();
builder.Services.AddSingleton<IBot, MyBot>();
builder.Services.AddSingleton<IBotInvokerService,BotInvokerService>();
builder.Services.AddSingleton<FaqService>();


builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
    builder => builder.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
});


// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v2", new OpenApiInfo
    {
        Title = "Client IntelliSave",
        Version = "v2",
        Description = "API IntelliSave",
    });
});
var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
}

app.UseCors("AllowAll");

app.UseRouting();

app.UseAuthorization();

app.MapControllers();

app.UseSwagger();
app.UseSwaggerUI(options => options.SwaggerEndpoint("/swagger/v2/swagger.json", "IntelliSave"));


app.Run();

