type Props = {
  onCreate: () => void;
};

export function Header({ onCreate }: Props) {
  return (
    <header className="header">
      <div>
        <h1>GastroAPP</h1>
        <p>Bilboko talde gastronomikoaren zereginak antolatzeko</p>
      </div>

      <button className="primaryButton" onClick={onCreate}>
        + Zeregina
      </button>
    </header>
  );
}