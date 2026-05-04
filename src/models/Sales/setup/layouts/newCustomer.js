export const NewCustomer = () => `
    <h1 class="text-2xl font-bold text-slate-900 dark:text-white">New Customers</h1>

    <!-- Single Form wrapping both cards -->
    <form class="flex flex-col mt-16 md:flex-row gap-6">
    
        <!-- First Card - takes 3/4 width on desktop -->
        <div class="card bg-white rounded-lg shadow-md p-6 flex-3 mt-8">
            <div class="mb-4">
                <h2 class="text-xl font-bold">Customer Information</h2>
                <p class="text-gray-600">Enter header details for customer</p>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <!-- Row 1 -->
                <div>
                    <label for="customerCode" class="block text-sm font-medium text-gray-700 mb-1">Customer Code</label>
                    <input placeholder="Enter Customer Code" type="text" id="customerCode" name="customerCode" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>
                
                <div>
                    <label for="siteCode" class="block text-sm font-medium text-gray-700 mb-1">Customer Site Code</label>
                    <input placeholder="Enter Site Code" type="text" id="siteCode" name="siteCode" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>
                <!-- Row 2 -->
                <div>
                    <label for="customerName" class="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                    <input placeholder="Enter Customer Name" type="text" id="customerName" name="customerName" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>
                
                <div>
                    <label for="customerDispName" class="block text-sm font-medium text-gray-700 mb-1">Customer Display Name</label>
                    <input placeholder="Enter Customer Display Name" type="text" id="customerDispName" name="customerDispName" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>

                <!-- Row 3 -->
                <div>
                    <label for="customerType" class="block text-sm font-medium text-gray-700 mb-1">Customer Type</label>
                    <select id="customerType" name="customerType" class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm">
                        <option value="">Select Customer Type</option>
                    </select>
                </div>

                <div>
                    <label for="defaultCurrencyCode" class="block text-sm font-medium text-gray-700 mb-1">Default Currency Code</label>
                    <select id="defaultCurrencyCode" name="defaultCurrencyCode" class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm">
                        <option value="">Select Default Currency Code</option>
                    </select>
                </div>
                <!-- Row 4 -->
                <div>
                    <label for="defaultPaymentTermCode" class="block text-sm font-medium text-gray-700 mb-1">Default Payment Term Code</label>
                    <select id="defaultPaymentTermCode" name="defaultPaymentTermCode" class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm">
                        <option value="">Select Default Payment Term Code</option>
                    </select>
                </div>

                <div>
                    <label for="creditLimit" class="block text-sm font-medium text-gray-700 mb-1">Credit Limit</label>
                    <input placeholder="Enter Credit Limit" min="0" type="number" id="creditLimit" name="creditLimit" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>

                <div>
                    <label for="creditStatusCode" class="block text-sm font-medium text-gray-700 mb-1">Credit Status Code</label>
                    <select id="creditStatusCode" name="creditStatusCode" class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm">
                        <option value="">Select Credit Status Code</option>
                    </select>
                </div>

                <div class="flex ml-2 mt-5 gap-16">
                    <div class="flex items-center">
                        <input type="checkbox" id="isCreditAllowed" name="isCreditAllowed" class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500">
                        <label for="isCreditAllowed" class="ml-2 text-sm font-medium text-gray-700">Credit Allowed</label>
                    </div>
        
                    <div class="flex items-center">
                        <input type="checkbox" id="isCreditHold" name="isCreditHold" class="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500">
                        <label for="isCreditHold" class="ml-2 text-sm font-medium text-gray-700">On Credit Hold</label>
                    </div>
                </div>

                <div>
                    <label for="contactPerson" class="block text-sm font-medium text-gray-700 mb-1">Contact Person</label>
                    <input placeholder="Enter Contact Person" type="text" id="contactPerson" name="contactPerson" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>

                <div>
                    <label for="customerEmail" class="block text-sm font-medium text-gray-700 mb-1">Customer Email</label>
                    <input placeholder="Enter Customer Email" type="email" id="customerEmail" name="customerEmail" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>

                <div>
                    <label for="contactPhoneNumber" class="block text-sm font-medium text-gray-700 mb-1">Contact Phone Number</label>
                    <input placeholder="Enter Contact Phone Number" type="text" id="contactPhoneNumber" name="contactPhoneNumber" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>

                <div>
                    <label for="contactMobileNumber" class="block text-sm font-medium text-gray-700 mb-1">Contact Mobile Number</label>
                    <input placeholder="Enter Contact Mobile Number" type="text" id="contactMobileNumber" name="contactMobileNumber" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>

                <!-- Full width fields -->
                <div class="col-span-2">
                    <label for="customerAddress" class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input placeholder="Enter Address" type="text" id="customerAddress" name="customerAddress" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>
                
                <div class="col-span-2">
                    <label for="customerDescription" class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <input placeholder="Enter Description" type="text" id="customerDescription" name="customerDescription" class="w-full px-4 py-6 border border-gray-300 rounded-md placeholder:text-sm">
                </div>
            </div>
        </div>

        <!-- Second Card - takes 1/4 width on desktop -->
        <div class="card bg-white rounded-lg shadow-md p-6 flex-1 mt-8">
            <div class="mb-4">
                <h2 class="text-xl font-bold">Additional Information</h2>
                <p class="text-gray-600">Enter additional details</p>
            </div>
            <div class="grid grid-cols-1 gap-4">
                <div>
                    <label for="customerVATNo" class="block text-sm font-medium text-gray-700 mb-1">VAT No</label>
                    <input placeholder="Enter VAT No" type="text" id="customerVATNo" name="customerVATNo" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>
                
                <div>
                    <label for="customerSVATNo" class="block text-sm font-medium text-gray-700 mb-1">S-VAT No</label>
                    <input placeholder="Enter S-VAT No" type="text" id="customerSVATNo" name="customerSVATNo" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>
                
                <div>
                    <label for="customerCheckInFavour" class="block text-sm font-medium text-gray-700 mb-1">Check In Favour</label>
                    <input placeholder="Enter Check In Favour" type="text" id="customerCheckInFavour" name="customerCheckInFavour" class="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-sm">
                </div>
            </div>
        </div>
        
    </form>

    <button type="submit" class="mt-6 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save Customer</button>
`;