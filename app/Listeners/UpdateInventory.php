<?php

namespace App\Listeners;

use App\Events\OrderPlaced;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class UpdateInventory
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    public function __invoke(OrderPlaced $event): void
    {
        foreach ($event->order->items as $item) {
            $item->product->decrementStock($item->quantity);
        }
    }
}
