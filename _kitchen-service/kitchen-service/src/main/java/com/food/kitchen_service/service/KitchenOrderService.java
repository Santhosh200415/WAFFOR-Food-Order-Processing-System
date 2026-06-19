package com.food.kitchen_service.service;

import com.food.kitchen_service.entity.KitchenOrder;
import com.food.kitchen_service.repository.KitchenOrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class KitchenOrderService {

    private final KitchenOrderRepository kitchenOrderRepository;

    public KitchenOrderService(KitchenOrderRepository kitchenOrderRepository) {
        this.kitchenOrderRepository = kitchenOrderRepository;
    }

    public KitchenOrder createOrder(KitchenOrder order) {

        order.setStatus("PREPARING");

        return kitchenOrderRepository.save(order);
    }

    public List<KitchenOrder> getAllOrders() {
        return kitchenOrderRepository.findAll();
    }
}