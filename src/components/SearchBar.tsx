type SearchBarProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Buscar canción, artista o categoría..."
      value={value}
      onChange={onChange}
      style={{
        padding: '0.5rem',
        marginBottom: '1rem',
        width: '100%',
        borderRadius: '8px',
        border: '1px solid #ccc',
      }}
    />
  );
};

export default SearchBar;
