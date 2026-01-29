import Navbar from "../../components/global/Navbar";
import Footer from "../../components/global/Footer";
export default function SiteLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="grow">{children}</main>
            <Footer />
        </div>
    );
}
