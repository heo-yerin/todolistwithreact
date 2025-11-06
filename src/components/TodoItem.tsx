import type { Todo } from "../App";

export default function TodoItem({
  todo,
  onToggle,
  onRemove,
}: {
  todo: Todo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}) {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <span className={todo.done ? "done" : ""} style={{ marginLeft: 8 }}>
        {todo.text}
      </span>
      <button aria-label="삭제" onClick={() => onRemove(todo.id)}>
        X
      </button>
    </li>
  );
}
