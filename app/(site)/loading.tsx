import { Loader } from '@/components/Logo';

export default function Loading() {
  return (
    <div className="vera-loader-delay flex min-h-[60vh] items-center justify-center">
      <Loader label="Loading page" />
    </div>
  );
}
