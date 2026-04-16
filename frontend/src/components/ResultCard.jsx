export default function ResultCard({ data }) {
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
