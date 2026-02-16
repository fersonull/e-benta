<?php

namespace App\Listeners;

use App\Events\OrderPlaced;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class SendOrderConfirmation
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
        // Send order confirmation email to buyer
        // Mail::to($event->order->user->email)->send(new OrderConfirmationMail($event->order));
        
        // Notify sellers about new order items
        // foreach ($event->order->items->groupBy('seller_id') as $sellerId => $items) {
        //     $seller = Seller::find($sellerId);
        //     Mail::to($seller->user->email)->send(new NewOrderItemsMail($seller, $items));
        // }
    }
}
