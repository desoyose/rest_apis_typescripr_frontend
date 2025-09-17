import { Form, useNavigate, type ActionFunctionArgs, redirect, useFetcher } from "react-router-dom"
import type { Product } from "../types"
import { formatCurrency } from "../utils"
import { deleteProduct } from "../services/ProductService"

type ProductDetailsProps = {
    product: Product
}
export async function action({ params }: ActionFunctionArgs) {
    if (!params.id) {
        throw new Response("ID de producto requerido", { status: 400 });
    }

    await deleteProduct(Number(params.id));
    return redirect('/'); // ✅ React Router ahora sabe que tiene que redirigir
}

export default function ProductDetails({ product }: ProductDetailsProps) {
    const fetcher = useFetcher()
    const navigate = useNavigate()
    const isAvailable = product.availability
    return (
        <>
            <tr className="border-b ">
                <td className="p-3 text-lg text-gray-800">
                    {product.name}
                </td>
                <td className="p-3 text-lg text-gray-800">
                    {formatCurrency(product.price)}
                </td>
                <td className="p-3 text-lg text-gray-800">
                    <fetcher.Form method="POST">
                        <button
                        type="submit"
                        name="id"
                        value={product.id}
                        className={`${isAvailable ? 'text-black' : 'text-red-600'} rounded-lg text-xs uppercase p-2 font-bold w-full hover:cursor-pointer border border-gray-200`}
                        >
                            {isAvailable ? 'Disponible' : 'No disponible'}
                        </button>
                    </fetcher.Form>
                </td>
                <td className="p-3 text-lg text-gray-800 ">
                    <div className="flex gap-2 items-center">
                        <button className=" bg-indigo-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
                            onClick={() => navigate(`/productos/${product.id}/editar`)}
                        >Editar</button>
                        <Form
                            className=" w-full"
                            method="POST"
                            action={`productos/${product.id}/eliminar`}
                            onSubmit={(e) => {
                                if (!confirm('¿Eliminar?')) {

                                    e.preventDefault
                                }
                            }}>
                            <input type="submit" value={'Eliminar'}
                                className=" bg-red-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
                            />
                        </Form>
                    </div>
                </td>
            </tr>
        </>
    )
}
