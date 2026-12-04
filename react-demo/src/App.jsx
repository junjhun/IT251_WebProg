import {useState} from "react";
import Navbar from "./components/Navbar";
import AddMemberForm from "./components/AddMemberForm";
import MemberCard from "./components/MemberCard";

function App() {
	const [members, setMembers] = useState([
		{
			id: 1,
			name: "Tony Stark",
			role: "Frontend Developer",
			department: "SOCIT",
			isOnline: true,
		},
		{
			id: 2,
			name: "Peter Parker",
			role: "Backend Developer",
			department: "SOE",
			isOnline: false,
		},
		{
			id: 3,
			name: "Bruce Wayne",
			role: "UI/UX Designer",
			department: "SOMA",
			isOnline: true,
		},
	]);

// 	Search, Filter, Darkmode
	const [searchQuery, setSearchQuery] = useState("");
	const [showOnlineOnly, setShowOnlineOnly] = useState(false);
	const [isDark, setIsDark] = useState(false);

// 	Handlers
	function handleAddMember(newMember) {
		setMembers([newMember, ...members]);
	}

	function handleToggleStatus(targetId) {
		setMembers(
			members.map((member) =>
				member.id === targetId
					? { ...member, isOnline: !member.isOnline }
					: member
			)
		);
	}

	function handleDeleteMember(targetId) {
		setMembers(members.filter((member) => member.id !== targetId));
	}

	const onlineCount = members.filter((m) => m.isOnline).length;

	const visibleMembers = members.filter((member)=> {
		const query = searchQuery.toLowerCase().trim();
		const matchesSearch =
			member.name.toLowerCase().includes(query) ||
			member.role.toLowerCase().includes(query) ||
			member.department.toLowerCase().includes(query);

		const matchesOnline = showOnlineOnly ? member.isOnline : true;
		return matchesSearch && matchesOnline;
	});

	return (
		<div className={isDark ? "dark" : "" }>
			<div className="min-h-screen bg-slate-50 dark:bg-slate-900">
				<Navbar
					brandName="Stark Industries"
					onlineCount={onlineCount}
					totalCount={members.length}
					isDark={isDark}
					onToggleDark={() => setIsDark(!isDark)}
				/>

				<main className="mx-auto max-w-5xl p-4">
					<div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
						<AddMemberForm onAddMember={handleAddMember} />

						<div className="flex items-center gap-3">
							<input
								type="text"
								placeholder="Search by name, role, or department"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:placeholder:text-slate-500"
							/>

							<label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
								<input
									type="checkbox"
									checked={showOnlineOnly}
									onChange={(e) => setShowOnlineOnly(e.target.checked)}
									className="h-4 w-4 rounded border border-slate-300 bg-white text-blue-600 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:ring-offset-slate-900"
								/>
								Show Online Only
							</label>
						</div>
					</div>

					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{visibleMembers.map((member) => (
							<MemberCard
								key={member.id}
								id={member.id}
								name={member.name}
								role={member.role}
								department={member.department}
								isOnline={member.isOnline}
								onToggleStatus={handleToggleStatus}
								onDelete={handleDeleteMember}
							/>
						))}
					</div>
				</main>
			</div>
		</div>
	);
}

export default App;