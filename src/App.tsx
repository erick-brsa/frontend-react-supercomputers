import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import HeroHeader from './components/layout/HeroHeader';
import AlertBanner from './components/common/AlertBanner';
import SupercomputerList from './components/supercomputers/SupercomputerList';
import SupercomputerFormModal from './components/supercomputers/SupercomputerFormModal';
import { apiClient } from './services/api';
import type { Supercomputer, SupercomputerPayload } from './types';

const defaultValues: SupercomputerPayload = {
	name: '',
	country: '',
	cores: undefined as unknown as number,
	ram: undefined as unknown as number,
	storage: undefined as unknown as number,
	teraflops: undefined as unknown as number,
	operating_system: ''
};

function App() {
	const [supercomputers, setSupercomputers] = useState<Supercomputer[]>([]);
	const [editingId, setEditingId] = useState<number | null>(null);
	const [showForm, setShowForm] = useState(false);
	const [loading, setLoading] = useState(true);
	const [alert, setAlert] = useState<{
		type: 'success' | 'error';
		msg: string;
	} | null>(null);

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting }
	} = useForm<SupercomputerPayload>({
		defaultValues,
		mode: 'onBlur'
	});

	const fetchSupercomputers = useCallback(async () => {
		setLoading(true);
		try {
			const { data } = await apiClient.get<Supercomputer[]>(
				'/supercomputers/'
			);
			setSupercomputers(data);
		} catch (error) {
			console.error(error);
			setAlert({
				type: 'error',
				msg: 'No fue posible cargar las supercomputadoras.'
			});
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchSupercomputers();
	}, [fetchSupercomputers]);

	const onSubmit = handleSubmit(async data => {
		setAlert(null);
		const payload = {
			...data,
			name: data.name.trim(),
			country: data.country.trim(),
			operating_system: data.operating_system.trim()
		};

		try {
			if (editingId) {
				await apiClient.put(`/supercomputers/${editingId}/`, payload);
				setAlert({
					type: 'success',
					msg: 'Supercomputadora actualizada correctamente.'
				});
			} else {
				await apiClient.post('/supercomputers/', payload);
				setAlert({
					type: 'success',
					msg: 'Supercomputadora registrada.'
				});
			}
			await fetchSupercomputers();
			reset(defaultValues);
			setEditingId(null);
			setShowForm(false);
		} catch (error) {
			console.error(error);
			setAlert({
				type: 'error',
				msg: 'Ocurrió un error al guardar la supercomputadora. Intenta nuevamente.'
			});
		}
	});

	const startEdit = (record: Supercomputer) => {
		setEditingId(record.id ?? null);
		reset({
			name: record.name,
			country: record.country,
			cores: record.cores,
			ram: record.ram,
			storage: record.storage,
			teraflops: record.teraflops,
			operating_system: record.operating_system
		});
		window.scrollTo({ top: 0, behavior: 'smooth' });
		setShowForm(true);
	};

	const openForm = () => {
		reset(defaultValues);
		setEditingId(null);
		setShowForm(true);
	};

	const cancelEdit = () => {
		setEditingId(null);
		reset(defaultValues);
		setShowForm(false);
	};

	const handleDelete = async (id?: number) => {
		if (!id) return;
		const confirmed = window.confirm('¿Eliminar esta supercomputadora?');
		if (!confirmed) return;

		try {
			await apiClient.delete(`/supercomputers/${id}/`);
			setAlert({ type: 'success', msg: 'Supercomputadora eliminada.' });
			if (editingId === id) {
				cancelEdit();
			}
			fetchSupercomputers();
		} catch (error) {
			console.error(error);
			setAlert({
				type: 'error',
				msg: 'No se pudo eliminar. Intenta de nuevo.'
			});
		}
	};

	const actionLabel = editingId ? 'Actualizar' : 'Registrar';

	return (
		<div className="min-h-screen bg-transparent py-12 sm:py-16">
			<SupercomputerFormModal
				isOpen={showForm}
				actionLabel={actionLabel}
				onClose={cancelEdit}
				onSubmit={onSubmit}
				register={register}
				errors={errors}
				isSubmitting={isSubmitting}
			/>
			<div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6">
				<HeroHeader />

				<div className="flex justify-end">
					<button
						type="button"
						onClick={openForm}
						className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-base font-semibold text-white shadow-[0_18px_32px_rgba(15,23,42,0.5)] hover:shadow-[0_22px_36px_rgba(15,23,42,0.35)] focus:outline-none focus:ring-4 focus:ring-sky-200"
					>
						Añadir supercomputadora
					</button>
				</div>

				{alert && <AlertBanner message={alert.msg} type={alert.type} />}

				<SupercomputerList
					items={supercomputers}
					loading={loading}
					onReload={fetchSupercomputers}
					onEdit={startEdit}
					onDelete={handleDelete}
				/>
			</div>
		</div>
	);
}

export default App;
