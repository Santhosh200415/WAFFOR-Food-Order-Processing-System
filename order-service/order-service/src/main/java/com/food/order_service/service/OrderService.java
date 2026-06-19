package com.food.order_service.service;

import com.food.order_service.entity.Order;
import com.food.order_service.entity.OrderStatus;
import com.food.order_service.messaging.OrderProducer;
import com.food.order_service.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderProducer orderProducer;
    private final CamundaService camundaService;

    public OrderService(OrderRepository orderRepository,
                        OrderProducer orderProducer,
                        CamundaService camundaService) {

        this.orderRepository = orderRepository;
        this.orderProducer = orderProducer;
        this.camundaService = camundaService;
    }

    public Order createOrder(Order order) {

        order.setStatus(OrderStatus.PLACED);

        Order savedOrder = orderRepository.save(order);

        orderProducer.sendOrderCreatedMessage(
                "Order Created : " + savedOrder.getId()
        );

        camundaService.startWorkflow(savedOrder.getId());

        return savedOrder;
    }

    public Order updateStatus(Long id, OrderStatus status) {

        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setStatus(status);

        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }

    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
}