
using Microsoft.EntityFrameworkCore;
using TaskFlow.Api.Data;
using TaskFlow.Api.DTOs;
using TaskFlow.Api.Models;
using Microsoft.AspNetCore.Mvc;

namespace TaskFlow.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly TaskDbContext _context;

    public TasksController(TaskDbContext context)
    {
        _context = context;
    }
    
[HttpGet]
public async Task<ActionResult<IEnumerable<TaskItem>>> GetTasks(
    [FromQuery] string? status,
    [FromQuery] string? priority)
{
    var query = _context.Tasks.AsNoTracking().AsQueryable();

    if (!string.IsNullOrWhiteSpace(status))
        query = query.Where(t => t.Status == status);

    if (!string.IsNullOrWhiteSpace(priority))
        query = query.Where(t => t.Priority == priority);

    var tasks = await query
        .OrderByDescending(t => t.CreatedAt)
        .ToListAsync();

    return Ok(tasks);
}

[HttpGet("{id:guid}")]
public async Task<ActionResult<TaskItem>> GetTaskById(Guid id)
{
    var task = await _context.Tasks
        .AsNoTracking()
        .FirstOrDefaultAsync(t => t.Id == id);

    if (task == null)
        return NotFound(new { message = "Task not found." });

    return Ok(task);
}

    [HttpPost]
    public async Task<ActionResult<TaskItem>> CreateTask(
        CreateTaskDto dto)
    {
        var task = new TaskItem
        {
            Title = dto.Title.Trim(),
            Description = dto.Description?.Trim(),
            Priority = dto.Priority,
            Status = "Pending",
            DueDate = dto.DueDate,
            CreatedAt = DateTime.UtcNow
        };

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetTaskById),
            new { id = task.Id },
            task
        );
    }
}
