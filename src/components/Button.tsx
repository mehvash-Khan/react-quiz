export default function Button(props: { label: string; onClick }) {
  return (
    <button
      className="rounded-3xl px-6 py-2 m-3 bg-blue-300 hover:bg-blue-200"
      onClick={() => {
        props.onClick();
      }}
    >
      {props.label}
    </button>
  );
}
