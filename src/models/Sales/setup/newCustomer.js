export const NewCustomer = () => `
    <h1 class="text-2xl font-bold text-slate-900 dark:text-white">New Customerssss</h1>

    <div class="card bg-white rounded-lg shadow-md p-6 w-full max-w-4xl">
        <div class="mb-4">
            <h2 class="text-xl font-bold">Customer Information</h2>
            <p class="text-gray-600">Enter header details for customer</p>
        </div>
	
	<form class="grid grid-cols-2 gap-4">
		
		<!-- Row 1 -->
		<div>
			<label for="customerCode" class="block text-sm font-medium text-gray-700 mb-1">Customer Code</label>
			<input placeholder="Enter Customer Code" type="text" id="customerCode" name="customerCode" class="w-full px-3 py-2 border border-gray-300 rounded-md">
		</div>
		
		<div>
			<label for="customerName" class="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
			<input placeholder="Enter Customer Name" type="text" id="customerName" name="customerName" class="w-full px-3 py-2 border border-gray-300 rounded-md">
		</div>
		
		<!-- Row 2 -->
		<div>
			<label for="customerEmail" class="block text-sm font-medium text-gray-700 mb-1">Customer Email</label>
			<input placeholder="Enter Customer Email" type="email" id="customerEmail" name="customerEmail" class="w-full px-3 py-2 border border-gray-300 rounded-md">
		</div>
		
		<div>
			<label for="customerContactNumber" class="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
			<input placeholder="Enter Contact Number" type="text" id="customerContactNumber" name="customerContactNumber" class="w-full px-3 py-2 border border-gray-300 rounded-md">
		</div>
		
		<!-- Row 3 -->
		<div>
			<label for="customerVATNo" class="block text-sm font-medium text-gray-700 mb-1">VAT No</label>
			<input placeholder="Enter VAT No" type="text" id="customerVATNo" name="customerVATNo" class="w-full px-3 py-2 border border-gray-300 rounded-md">
		</div>
		
		<div>
			<label for="customerSVATNo" class="block text-sm font-medium text-gray-700 mb-1">S-VAT No</label>
			<input placeholder="Enter S-VAT No" type="text" id="customerSVATNo" name="customerSVATNo" class="w-full px-3 py-2 border border-gray-300 rounded-md">
		</div>
		
		<div>
			<label for="customerCheckInFavour" class="block text-sm font-medium text-gray-700 mb-1">Check In Favour</label>
			<input placeholder="Enter Check In Favour" type="text" id="customerCheckInFavour" name="customerCheckInFavour" class="w-full px-3 py-2 border border-gray-300 rounded-md">
		</div>
		
		<!-- Full width fields -->
		<div class="col-span-2">
			<label for="customerAddress" class="block text-sm font-medium text-gray-700 mb-1">Address</label>
			<input placeholder="Enter Address"  type="text" id="customerAddress" name="customerAddress" class="w-full px-3 py-2 border border-gray-300 rounded-md">
		</div>
		
		<div class="col-span-2">
			<label for="customerDescription" class="block text-sm font-medium text-gray-700 mb-1">Description</label>
			<input placeholder="Enter Description" type="text" id="customerDescription" name="customerDescription" class="w-full px-4 py-6 border border-gray-300 rounded-md">
		</div>
	</form>
</div>

`;