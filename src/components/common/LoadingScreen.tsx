import { Loader } from '@mantine/core';

export const LoadingScreen = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <Loader size="xl" variant="bars" />
    </div>
  );
};
