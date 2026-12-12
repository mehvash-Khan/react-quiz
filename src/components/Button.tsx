export default function Button(props: { disabled, label: string; onClick }) {
 
  console.log(props.disabled)
  return (
    <button
    disabled={props.disabled}
      className="rounded-3xl px-6 py-2 m-3 bg-blue-300 hover:bg-blue-200 disabled:cursor-not-allowed disabled:hover:bg-blue-300" 
      onClick={() => {
        props.onClick();
      }}
    >
      {props.label}
    </button>
  );
}
