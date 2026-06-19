package com.food.kitchen_service.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class KitchenController {

  @GetMapping("/kitchen/process")
  public String processKitchen() {

    System.out.println("===== KITCHEN SERVICE CALLED =====");

    return "Food Prepared";
  }
}