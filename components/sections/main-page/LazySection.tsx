import { Suspense } from 'react';
import { PageLoader } from '@/components/ui';
import ErrorBoundary from '@/components/ErrorBoundary';

export const LazySection = ({
	children,
	message,
	loaderHeight = '320px',
}: {
	children: React.ReactNode;
	message: string;
	loaderHeight?: string;
}) => {
	return (
		<ErrorBoundary message={message}>
			<Suspense
				fallback={<PageLoader variant="block" height={loaderHeight} />}
			>
				{children}
			</Suspense>
		</ErrorBoundary>
	);
};
