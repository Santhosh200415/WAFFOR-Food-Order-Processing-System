package com.food.delivery_service.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DeliveryController {

    @GetMapping("/delivery/process")
    public String processDelivery() {

        System.out.println("===== DELIVERY SERVICE CALLED =====");

        return "Order Delivered";
    }
}