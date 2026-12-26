// Circle with the first letter of the username
export default function Avatar({ name }) {
  return <span className="avatar">{name[0].toUpperCase()}</span>;
}
