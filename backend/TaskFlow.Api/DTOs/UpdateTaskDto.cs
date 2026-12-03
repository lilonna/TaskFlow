
using System;
using System.Threading.Tasks;

[HttpPut("{id:guid}")]
public async Task<IActionResult> UpdateTask(
    Guid id,
    UpdateTaskDto dto)
{
    var task = await _context.Tasks.FindAsync(id);

    if (task == null)
        return NotFound(new { message = "Task not found." });

    task.Title = dto.Title.Trim();
    task.Description = dto.Description?.Trim();
    task.Priority = dto.Priority;
    task.Status = dto.Status;
    task.DueDate = dto.DueDate;

    await _context.SaveChangesAsync();

    return Ok(task);
}

[HttpDelete("{id:guid}")]
public async Task<IActionResult> DeleteTask(Guid id)
{
    var task = await _context.Tasks.FindAsync(id);

    if (task == null)
        return NotFound(new { message = "Task not found." });

    _context.Tasks.Remove(task);
    await _context.SaveChangesAsync();

    return NoContent();
}

