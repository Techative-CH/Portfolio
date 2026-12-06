import { Outlet } from "react-router-dom";
import Header from "../ui/Header";

const MainLayout = () => {
	return (
		<div className="min-h-screen flex flex-col p-5">
			<Header />
			<main className="my-5 flex-1">
				<Outlet />
			</main>
		</div>
	);
};

export default MainLayout;
