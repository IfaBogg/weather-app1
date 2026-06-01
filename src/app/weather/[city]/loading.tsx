export default function Loading() {
    return (
        <main className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-blue-300">
            <div className="text-center">

                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

                <p className="mt-4 text-gray-600">
                    Loading weather...
                </p>
            </div>
        </main>
    );
}