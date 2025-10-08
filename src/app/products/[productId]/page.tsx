export default function ProductPage({ params }: { params: { productId: string } }) {
    return (
        <div>
            <h1>Product ID: {params.productId}</h1>
            <p>Details about product {params.productId} will go here.</p>
        </div>
    )
}