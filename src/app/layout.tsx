import React from 'react';

const Layout: React.FC = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Enterprise Application</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
};

export default Layout;