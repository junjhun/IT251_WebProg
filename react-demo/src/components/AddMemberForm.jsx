import {useState} from "react";

function AddMemberForm({ onAddMember }) {
	const [name, setName] = useState("");
	const [role, setRole] = useState("");
	const [department, setDepartment] = useState("SOCIT");
	const [error, setError] = useState("");

	function handleSubmit(e) {
		e.preventDefault();

		if(name.trim() === "" || role.trim() === "") {
			setError("Please fil out both Name and Role.");
			return;
		}

		onAddMember({
			id: Date.now(),
			name: name.trim(),
			role: role.trim(),
			department,
			isOnline: true,
		});

	// 	Reset
		setName("");
		setRole("");
		setDepartment("SOCIT");
		setError("");
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900"
		>
			<h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
				Add Team Member
			</h2>

			<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
				<input
					type="text"
					placeholder="Full Name (e.g. Benard Tubeo)"
					value={name}
					onChange={(e) => setName(e.target.value)}
					className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:placeholder:text-slate-500"
				/>

				<input
					type="text"
					placeholder="Role (e.g. Frontend Developer)"
					value={role}
					onChange={(e) => setRole(e.target.value)}
					className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:placeholder:text-slate-500"
				/>

				<select
					value={department}
					onChange={(e) => setDepartment(e.target.value)}
					className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:placeholder:text-slate-500"
				>
					<option value="SOCIT">SOCIT</option>
					<option value="SOMA">SOMA</option>
					<option value="SOE">SOE</option>
				</select>

				<button
					type="submit"
					className="cursor-pointer rounded-xl border border-blue-500 bg-blue-500 px-3 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-blue-400 dark:bg-blue-400 dark:hover:bg-blue-500"
					>
					+ Add Member
				</button>
			</div>
			{error && (
				<p className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-300">
					{error}
				</p>
			)}
		</form>
	);
}

export default AddMemberForm;