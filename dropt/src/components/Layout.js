const layoutStyle = {
  width: '100%',
  height: '100vh',
  padding: 0,
  margin: 0,
  overflow: 'hidden'
};

function Layout({ children }) {
  return (
    <div style={layoutStyle}>
      {children}
    </div>
  );
} 