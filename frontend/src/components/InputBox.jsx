export default function InputBox({ value, setValue, onSubmit }) {
  return (
    <div>
      <input value={value} onChange={(e) => setValue(e.target.value)} />
      <button onClick={onSubmit}>Submit</button>
    </div>
  );
}
