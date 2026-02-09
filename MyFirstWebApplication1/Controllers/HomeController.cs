using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using MyFirstWebApplication1.Models;
// This controller is used to handle the home page and the calculator page
namespace MyFirstWebApplication1.Controllers;

public class HomeController : Controller
{
    // This action is used to display the home page
    public IActionResult Index()
    {
        return View();
    }

    // This action is used to display the calculator page
    public IActionResult Calculator()
    {
        return View();
    }

    // This action is used to display the error page
    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}