<?php
namespace App\Http\Controllers;

use App\Models\Item;
use Illuminate\Http\Request;

class ItemController extends Controller
{
    public function index() {
        return Item::all();
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'nama' => 'required',
            'jumlah' => 'required|integer',
            'satuan' => 'required'
        ]);

        return Item::create($request->all());
    }

    public function show($id) {
        return Item::findOrFail($id);
    }

    public function update(Request $request, $id) {
        $item = Item::findOrFail($id);
        $item->update($request->all());
        return $item;
    }

    public function destroy($id) {
        return Item::destroy($id);
    }
}